#include "WiFi.h"
#include "SPIFFS.h"
#include "ESPAsyncWebServer.h"
#include <AsyncTCP.h>


const char* ssid = "DECOBUGA";
const char* contra = "Jorgerocha1";

const int pinBoton = 4;


AsyncWebServer  server(80);
void setup() {
  Serial.begin(115200);
  SPIFFS.begin(true);

  WiFi.begin(ssid, contra);
  while(WiFi.status()!= WL_CONNECTED)
  {
    delay(1000);
  }
  Serial.println("Conectado a la red");
  Serial.println(WiFi.localIP());
  
  
  pinMode(pinBoton, INPUT_PULLUP);

  
  server.serveStatic("/", SPIFFS, "/").setDefaultFile("index.html");
  
   server.on("/salto", HTTP_GET, [](AsyncWebServerRequest *request)
   {
      int estado = digitalRead(pinBoton);    
      request->send(200, "text/plain", String(estado)); 
    });
    server.begin();

}

void loop() {
  

}
