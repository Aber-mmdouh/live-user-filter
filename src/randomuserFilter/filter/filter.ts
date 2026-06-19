import { Component, inject, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { Irandom } from '../irandom';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Iresponce{
  results:Irandom[]
}

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter implements OnInit {
  private http=inject(HttpClient)
  users=signal<Irandom[]>([])
input=signal('')
ngOnInit() {
    this.http.get<Iresponce>('https://randomuser.me/api?results=50').subscribe((res)=>
this.users.set(res.results)

   ) }
filter(){
  return this.users.update(()=>this.users().filter((item)=>item.name.first.toLowerCase().includes(this.input().toLowerCase())))
}

  }
