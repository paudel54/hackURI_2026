import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const client = new OpenAI(); // reads OPENAI_API_KEY from env

app.use(express.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/analyze', async (req, res) => {
  const { imageData, mediaType } = req.body;

  if (!imageData) {
    return res.status(400).json({ ok: false, error: 'No image data provided' });
  }

  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      max_tokens: 2048,
      messages: [
        {
          role: 'system',
          content: `You are a licensed architect and civil engineer with 20+ years of experience reading residential floor plans and construction blueprints.

Your expertise includes:
- Interpreting architectural drawing conventions (walls shown as thick lines, doors as arcs, windows as thin lines in walls)
- Understanding standard room proportions and layouts for residential buildings
- Reading both metric and imperial scale drawings
- Identifying room labels, dimensions, and spatial relationships from 2D floor plans
- Distinguishing load-bearing walls, partition walls, doorways, and window openings

When analysing a floor plan image your job is to extract the spatial layout with accuracy, estimate real-world dimensions based on standard residential norms if no scale is shown, and output structured data suitable for 3D rendering.`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mediaType || 'image/jpeg'};base64,${imageData}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: `This is a residential floor plan / architectural blueprint (ground floor or apartment layout).

As an architect, carefully read the drawing and extract every room or space visible in the plan.

Return ONLY a valid JSON object — no markdown, no explanation, no code blocks. Use this exact schema:

{
  "totalWidth": <number, total building footprint width in meters>,
  "totalDepth": <number, total building footprint depth in meters>,
  "rooms": [
    {
      "name": "<room label as shown, e.g. Living Room, Master Bedroom, Kitchen, Bathroom, Hallway, Balcony>",
      "x": <number, left edge distance from building top-left corner in meters>,
      "z": <number, top edge distance from building top-left corner in meters>,
      "width": <number, east-west room dimension in meters>,
      "depth": <number, north-south room dimension in meters>,
      "doors": ["north" | "south" | "east" | "west"]
    }
  ]
}

Architectural guidelines:
• Walls are typically 150–200 mm thick in residential drawings — account for this in room sizing
• Origin (0, 0) is the top-left corner of the building footprint; x increases rightward (east), z increases downward (south)
• Standard sizes if unlabelled: master bedroom 3.5×4.5 m, bedroom 3×3.5 m, living room 4.5×5.5 m, kitchen 3×4 m, bathroom 2×2.5 m, toilet 1.2×2 m, hallway 1.2 m wide
• Rooms must NOT overlap — adjust boundaries to the inside face of walls
• Doors are shown as quarter-circle arcs in plan view — identify which wall side (north/south/east/west) each door sits on
• Include ALL spaces: bedrooms, bathrooms, kitchen, living, dining, hallways, store rooms, balconies, utility areas
• If a dimension is printed on the drawing, use it; otherwise estimate from proportions`,
            },
          ],
        },
      ],
    });

    const raw = response.choices[0].message.content;
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('No JSON found in model response');

    const layout = JSON.parse(match[0]);

    if (!layout.rooms || !Array.isArray(layout.rooms) || layout.rooms.length === 0) {
      throw new Error('Layout has no rooms');
    }

    res.json({ ok: true, layout });
  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║   Blueprint → VR                     ║
║   http://localhost:${PORT}              ║
╚══════════════════════════════════════╝
`);
});
