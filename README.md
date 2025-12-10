ESP32 Async Game Server 🎮⚡

A full-stack embedded system that hosts and serves a web-based video game directly from an ESP32 microcontroller, controlled in real time through physical hardware.
![ESP32](https://img.shields.io/badge/Hardware-ESP32-red)
![C++](https://img.shields.io/badge/Firmware-C%2B%2B-blue)
![JavaScript](https://img.shields.io/badge/Frontend-HTML5%20%2F%20JS-yellow)
![Server](https://img.shields.io/badge/Server-Async-green)


📋 Description

This project pushes the limits of traditional embedded servers by implementing an Asynchronous Client–Server Architecture. Its goal is to deliver a smooth gaming experience (a Dino Game clone) fully hosted in the ESP32’s flash memory, where the “jump” action is triggered exclusively by a physical button wired to the microcontroller.

The system uses SPIFFS to decouple the Frontend from the Firmware, and an optimized REST API with Smart Polling to maintain latencies under 50 ms over HTTP.

⚙️ System Architecture
graph TD
    subgraph "HARDWARE"
        Boton[Physical Button] -- "GND" --> Pin4((GPIO 4))
    end

    subgraph "ESP32 SERVER"
        SPIFFS[("SPIFFS Storage")]
        Server[["ESPAsyncWebServer"]]
        API_Logic["API Logic"]
    end

    subgraph "CLIENT (Browser)"
        JS["JS Game Engine"]
        Fetch["Smart Polling"]
    end

    Boton --> Pin4
    Pin4 --> API_Logic
    
    SPIFFS -- "Serves Files" --> Server
    Server -- "HTML/CSS/JS" --> JS
    
    JS -- "GET /salto" --> Server
    Server --> API_Logic
    API_Logic -- "0 or 1" --> Fetch
    Fetch -- "Action" --> JS

🚀 Key Features

Non-Blocking Server: Implemented with ESPAsyncWebServer to handle concurrency without freezing the core.

SPIFFS Storage: Frontend (HTML, CSS, JS) lives as individual files in flash memory instead of being embedded as strings in C++.

Hardware–Software Interface: Digital GPIO reads exposed via a Web API.

Low Latency: Recursive polling algorithm in JavaScript to simulate real-time behavior over HTTP.

🛠️ Tech Stack

Hardware: ESP32 Dev Board, Push Button, Internal Pull-Up Resistors

Firmware: C++ (Arduino Framework), AsyncTCP

Frontend: HTML5 Canvas, CSS3, Vanilla JavaScript (ES6+)

Protocols: TCP/IP, HTTP/1.1, REST

🔌 Hardware Connection

The wiring is minimal thanks to the ESP32’s internal pull-up resistors.

Component	ESP32 Pin	Notes
Button (Leg A)	GPIO 4	Configured as INPUT_PULLUP
Button (Leg B)	GND	Common ground
💻 Installation & Usage
Prerequisites

Arduino IDE or PlatformIO

ESP32 drivers installed

File upload tool: ESP32 Sketch Data Upload

Required Libraries

Install the following (via ZIP or Library Manager):

WiFi.h (native)

SPIFFS.h (native)

ESPAsyncWebServer

AsyncTCP

Deployment Steps

1. Clone the repository:

git clone https://github.com/tu-usuario/esp32-async-game.git


2. Configure WiFi:
Open the .ino file and edit your credentials:

const char* SSID = "YOUR_WIFI";
const char* CONTRA = "YOUR_PASSWORD";


3. Upload File System (Frontend):
Ensure the data folder contains index.html, style.css, and script.js.
In Arduino IDE: Tools → ESP32 Sketch Data Upload

4. Upload Firmware:
Compile and upload the .ino sketch.

5. Play:

Open the Serial Monitor (115200 baud)

Copy the assigned IP address

Open the IP in a browser (PC or mobile on the same network)

Press the physical button to jump!

📡 API Reference

The system exposes a single lightweight endpoint to read the button state.

GET /salto

Returns the logical state of the physical button.

200 OK Response (text/plain):

0   // Button Pressed (Active Low)
1   // Button Released
