import { Component } from '@angular/core';

import { appInfo } from '../../../data/app-info';
@Component({
  selector: 'app-headr',
  imports: [],
  templateUrl: './headr.html',
  styleUrl: './headr.css',
})
export class Headr {
  appInfo=appInfo;
}
