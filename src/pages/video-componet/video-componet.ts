import { Component } from '@angular/core';
import { Video } from '../../video';

@Component({
  selector: 'app-video-componet',
  imports: [],
  templateUrl: './video-componet.html',
  styleUrl: './video-componet.css',
})
export class VideoComponet {
  localVideoTrack: any;
  room:any;
  userName:any;
constructor(private videoService: Video) {}
async startCall() {
  const user = prompt('Enter name');
  this.userName = user;
  const room = await this.videoService.joinRoom(user!, 'room1');
this.room = room;

  console.log('Connected to room:', room.name);

  // ✅ LOCAL VIDEO
  // room.localParticipant.tracks.forEach(publication => {
  //   const track = publication.track;
  //   if (track && track.kind === 'video') {
  //     document.getElementById('local-video')
  //       ?.appendChild(track.attach());
  //   }
  // });

  room.localParticipant.tracks.forEach(publication => {
  const track = publication.track;

  if (track && track.kind === 'video') {
    this.localVideoTrack = track; // ✅ store it

    const element = track.attach();
    document.getElementById('local-video')
      ?.appendChild(element);
  }
});

  // ✅ EXISTING PARTICIPANTS
  room.participants.forEach(participant => {
    this.attachParticipantTracks(participant);
  });

  // ✅ NEW PARTICIPANTS
  // room.on('participantConnected', participant => {
  //   console.log('User joined:', participant.identity);
  //   this.attachParticipantTracks(participant);
  // });

  room.on('participantConnected', participant => {
  console.log(participant.identity + ' joined');

  this.showMessage(participant.identity + ' joined');

  this.attachParticipantTracks(participant);
});

room.on('participantDisconnected', participant => {
  console.log(participant.identity + ' left');

  this.showMessage(participant.identity + ' left');
});
}

attachParticipantTracks(participant: any) {
  const container = document.getElementById('remote-container');

  // 🔹 Handle already published tracks
  participant.trackPublications.forEach((publication: any) => {
    if (publication.isSubscribed) {
      const track = publication.track;
      if (track && track.kind === 'video') {
        container?.appendChild(track.attach());
      }
    }
  });

  // 🔹 Handle future tracks
  participant.on('trackSubscribed', (track: any) => {
    if (track.kind === 'video') {
      container?.appendChild(track.attach());
    }
  });
}

handleParticipant(participant: any) {

  const container = document.getElementById('remote-container');

  participant.tracks.forEach((publication: any) => {
    if (publication.isSubscribed) {
      const track = publication.track;
      container?.appendChild(track.attach());
    }
  });

  participant.on('trackSubscribed', (track: any) => {
    container?.appendChild(track.attach());
  });

  navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(() => console.log('Camera working'))
  .catch(err => console.error('Camera error:', err));
}
endCall() {
  this.videoService.leaveRoom();

  document.getElementById('local-video')!.innerHTML = '';
  document.getElementById('remote-container')!.innerHTML = '';
}

toggleCamera() {
  if (!this.room) return;

  // 🔴 CAMERA OFF
  if (this.localVideoTrack) {

    this.room.localParticipant.unpublishTrack(this.localVideoTrack);

    this.localVideoTrack.stop(); // ✅ turn off light

    document.getElementById('local-video')!.innerHTML = '';

    this.localVideoTrack = null; // ✅ IMPORTANT

    console.log('Camera OFF');

  } else {

    // 🟢 CAMERA ON (create new track)
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {

      const track = stream.getVideoTracks()[0];

      this.room.localParticipant.publishTrack(track);

      this.localVideoTrack = track;

      const video = document.createElement('video');
      video.srcObject = new MediaStream([track]);
      video.autoplay = true;
      video.muted = true;

      document.getElementById('local-video')!.appendChild(video);

      console.log('Camera ON');

    });
  }
}
showMessage(msg: string) {
  const container = document.getElementById('status');

  const div = document.createElement('div');
  div.innerText = msg;

  container?.appendChild(div);

  // optional: auto remove after 3 sec
  setTimeout(() => div.remove(), 3000);
}
}
