import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Cases {
  id: number;
  name: string;
  image?: string;
  place: string;
}

@Component({
  selector: 'app-day1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './day1.html',
  styleUrl: './day1.css',
})
export class Day1 {
  user: Cases = {
    id: 1,
    name: 'Muthu',
    place: 'Kanyakumari',
  };

  persons: Cases[] = [
    { id: 1, name: 'Muthu Kumar', image: 'https://picsum.photos/200?random=1', place: 'Nagercoil' },
    { id: 2, name: 'Arun Raj', image: 'https://picsum.photos/200?random=2', place: 'Kanyakumari' },
    { id: 3, name: 'Suresh', image: 'https://picsum.photos/200?random=3', place: 'Colachel' },
    { id: 4, name: 'Vignesh', image: 'https://picsum.photos/200?random=4', place: 'Marthandam' },
    { id: 5, name: 'Karthik', image: 'https://picsum.photos/200?random=5', place: 'Thuckalay' },
    { id: 6, name: 'Ramesh', image: 'https://picsum.photos/200?random=6', place: 'Kuzhithurai' },
    { id: 7, name: 'Siva', image: 'https://picsum.photos/200?random=7', place: 'Padmanabhapuram' },
    { id: 8, name: 'Prakash', image: 'https://picsum.photos/200?random=8', place: 'Eraniel' },
    { id: 9, name: 'Ganesh', image: 'https://picsum.photos/200?random=9', place: 'Boothapandi' },
    { id: 10, name: 'Manoj', image: 'https://picsum.photos/200?random=10', place: 'Rajakkamangalam' },
    { id: 11, name: 'Saravanan', image: 'https://picsum.photos/200?random=11', place: 'Thingalnagar' },
    { id: 12, name: 'Naveen', image: 'https://picsum.photos/200?random=12', place: 'Suchindram' },
    { id: 13, name: 'Deepak', image: 'https://picsum.photos/200?random=13', place: 'Agasteeswaram' },
    { id: 14, name: 'Ajith', image: 'https://picsum.photos/200?random=14', place: 'Kulasekaram' },
    { id: 15, name: 'Bala', image: 'https://picsum.photos/200?random=15', place: 'Arumanai' },
    { id: 16, name: 'Dinesh', image: 'https://picsum.photos/200?random=16', place: 'Thiruvattar' },
    { id: 17, name: 'Kishore', image: 'https://picsum.photos/200?random=17', place: 'Monday Market' },
    { id: 18, name: 'Santhosh', image: 'https://picsum.photos/200?random=18', place: 'Melpuram' },
    { id: 19, name: 'Ashok', image: 'https://picsum.photos/200?random=19', place: 'Kollencode' },
    { id: 20, name: 'Pradeep', image: 'https://picsum.photos/200?random=20', place: 'Manavalakurichi' },
  ];

  // 🔹 Pagination
  currentPage = 1;
  itemsPerPage = 4;

  get totalPages(): number {
    return Math.ceil(this.persons.length / this.itemsPerPage);
  }

  get paginatedPersons(): Cases[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.persons.slice(start, start + this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
  }
}
