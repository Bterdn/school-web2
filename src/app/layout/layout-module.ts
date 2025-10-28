import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Layout } from './layout';
import { RouterOutlet } from '@angular/router';
import { Menu } from "./menu/menu";

@NgModule({
  declarations: [Layout],
  imports: [CommonModule, RouterOutlet, Menu],
})
export class LayoutModule {}
