import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroCount } from './hero-count';

describe('HeroCount', () => {
  let component: HeroCount;
  let fixture: ComponentFixture<HeroCount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroCount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroCount);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
