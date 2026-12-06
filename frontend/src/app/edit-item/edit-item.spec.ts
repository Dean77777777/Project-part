import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditItemComponent } from './edit-item';

describe('EditItems', () => {
  let component: InstanceType<typeof EditItemComponent>;
  let fixture: ComponentFixture<InstanceType<typeof EditItemComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EditItemComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
