# Gemini API Checker 🚀

A sleek and powerful toolset for validating Google Gemini API keys. This project provides both a high-end web dashboard and a convenient Python CLI script.

## Table of Contents
- [Features](#features)
- [Web Dashboard](#web-dashboard)
- [CLI Tool](#cli-tool)
- [Installation](#installation)
- [Usage](#usage)

## Features ✨
- **Premium UI**: Modern glassmorphism design with backdrop blur and vibrant gradients.
- **Real-time API Validation**: Instantly check if your API key is active.
- **Model Listing**: Explore all available models (Gemini 2.5, 2.0 Flash, Gemma, etc.) associated with your key.
- **Fast & Responsive**: Built with vanilla HTML, CSS, and JS for maximum performance.

## Web Dashboard 🌐
The web dashboard provides an interactive experience with real-time feedback.
- **Path**: `index.html`
- **Tech Stack**: HTML5, Vanilla CSS, JavaScript.

## CLI Tool 💻
A simple Python script for quick terminal-based checks.
- **Path**: `checker.py`
- **Tech Stack**: Python, `google-generativeai`.

## Installation 🛠️

### Prerequisites
- Python 3.x
- `google-generativeai` library

### Setup
```bash
pip install google-generativeai
```

## Usage 🚀

### Web Interface
Simply open `index.html` in your browser.

### CLI Tool
```bash
python checker.py --key YOUR_API_KEY
```
Or set an environment variable:
```bash
export GEMINI_API_KEY=your_key_here
python checker.py
```

## Preview 📸
![Gemini API Checker Preview](file:///home/rossiex/.gemini/antigravity/brain/2ee9b91b-8dcd-4857-a837-b871810b5aa3/gemini_api_checker_results_1771911628292.png)
