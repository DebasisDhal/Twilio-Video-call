import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoComponet } from "../pages/video-componet/video-componet";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VideoComponet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('twilio-A');
}
