import { Injectable } from '@angular/core';
import { connect, Room } from 'twilio-video';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class Video {

  room!: Room;

  constructor(private http: HttpClient) {}

  async joinRoom(identity: string, roomName: string) {

    const response: any = await firstValueFrom(
      this.http.post('http://192.168.1.40:3000/token', {
        identity,
        room: roomName
      })
    );

    const token = response.token;

    this.room = await connect(token, {
      name: roomName,
  audio: true,
  video: { width: 640 }
    });

    return this.room;
  }

  leaveRoom() {
    if (this.room) {
      this.room.disconnect();
    }
  }
  }
  

