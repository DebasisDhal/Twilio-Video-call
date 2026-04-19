import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoComponet } from './video-componet';

describe('VideoComponet', () => {
  let component: VideoComponet;
  let fixture: ComponentFixture<VideoComponet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoComponet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoComponet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
