import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class Reports implements OnInit {
  range = 'This Month';
  sales = [
    { day: 'Mon', val: 42, amt: 18400 },
    { day: 'Tue', val: 68, amt: 29800 },
    { day: 'Wed', val: 55, amt: 24100 },
    { day: 'Thu', val: 82, amt: 36200 },
    { day: 'Fri', val: 96, amt: 42800 },
    { day: 'Sat', val: 100, amt: 51200 },
    { day: 'Sun', val: 74, amt: 33400 },
  ];
  topGifts = [
    { name: 'Custom Photo Mug ☕', orders: 342, rev: 284000, trend: '+32%' },
    { name: 'Photo Frame 🖼️', orders: 268, rev: 212000, trend: '+18%' },
    { name: 'Gift Hamper 🎀', orders: 214, rev: 198000, trend: '+24%' },
    { name: 'Name Necklace 💌', orders: 186, rev: 156000, trend: '+9%' },
    { name: 'Cushion 🧸', orders: 154, rev: 98000, trend: '-4%' },
  ];
  insights = [
    { icon: '🔥', title: 'Saturday is King', text: 'Saturday gives 32% more sales than any other day. Run weekend offers on Friday night.' },
    { icon: '💝', title: 'Gifts under ₹999 win', text: '68% customers buy gifts between ₹499 - ₹999. Keep bestsellers in this range.' },
    { icon: '📱', title: 'Mobile = 84% orders', text: 'Most buyers shop on mobile at 8-10 PM. Your site must be fast on phone.' },
  ];
  toast = '';

  ngOnInit() { }

  maxVal() { return Math.max(...this.sales.map(s => s.val)); }
  totalRev() { return this.sales.reduce((s, x) => s + x.amt, 0); }
  totalOrders() { return this.sales.reduce((s, x) => s + Math.round(x.amt / 450), 0); }
  setRange(r: string) { this.range = r; this.showToast('Showing ' + r + ' report 📊'); }
  download() { this.showToast('Report downloaded as PDF 📄'); }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}