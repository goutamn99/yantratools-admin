import { Component } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-bulk-import',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bulk-import.component.html',
  styleUrl: './bulk-import.component.css'
})
export class BulkImportComponent {

  constructor(private webapiService: WebapiService,private router:Router){
}

}
