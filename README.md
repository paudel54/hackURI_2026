# 🏗️ BlueprintVR & Construction Analytics

**BlueprintVR** is an industrial-grade web application that transforms standard 2D residential floor plans into immersive, interactive 3D VR environments. Using AI-powered layout analysis and advanced construction cost modeling, users can visualize, walk through, and even simulate demolition projects in real-time.

![Preview](public/preview.jpg) *(Add your own screenshot here!)*

## 🚀 Key Features

- **AI Blueprint Parsing**: Automatically detects rooms, doors, and dimensions from 2D images (PNG/JPG/WEBP) using GPT-4o.
- **Immersive Walkthrough**: Built with **Three.js** and **WebXR**, supporting both desktop mouse/keyboard and VR headsets.
- **Interactive Wall Demolition**: Enter "Demolition Mode" to interactively destroy walls with realistic crumble animations and debris physics.
- **Cost Analytics Dashboard**: Real-time estimation engine calculating labor, disposal, and permit costs based on wall area and structural integrity (load-bearing detection).
- **Pro-Grade Visuals**: Procedurally generated realistic brick textures, dynamic lighting, and a sleek glassmorphism HUD.
- **Local-First / Server-Assisted**: Express.js backend for AI processing with a highly optimized Three.js frontend.

## 🛠️ Technology Stack

- **Frontend**: Three.js, WebXR API, Vanilla JavaScript, CSS3
- **Backend**: Node.js, Express.js
- **AI/ML**: OpenAI GPT-4o API for spatial layout extraction
- **Environment**: Dotenv for secure API key management

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- OpenAI API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/BlueprintVR-Analytics.git
   cd BlueprintVR-Analytics
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root:
   ```env
   OPENAI_API_KEY=your_key_here
   PORT=3000
   ```

4. Launch the application:
   ```bash
   npm start
   ```

5. Visit `http://localhost:3000` in your browser.

## 🧮 Cost Model Details

The demolition estimation engine uses industry-standard rates:
- **Demolition Labor**: ~$45/m²
- **Disposal & Debris**: ~$12/m²
- **Surface Patching**: ~$18/m²
- **Load-Bearing Surcharge**: 2.2x multiplier for structural integrity
- **Flat Permit Fee**: $250 per project

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
# hackURI_2026
