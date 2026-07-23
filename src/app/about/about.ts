import { Component, OnInit } from '@angular/core';
import { About } from '../models/about.model';
import { AboutService } from '../services/about';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent implements OnInit{
  constructor(private aboutService: AboutService){}
  abouts: About[] = []

  ngOnInit(): void {
    this.aboutService.getAboutService().subscribe(data =>{
      this.abouts = data;
    })

  }

}
