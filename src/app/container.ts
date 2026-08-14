import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Contact {
  id: number;
  name: string;
  phone: string;
  email: string;
  birthday: string;
  social: string;
  notes: string;
}

type View = 'list' | 'add' | 'edit' | 'profile';

@Component({
  selector: 'app-container',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './container.html',
  styleUrl: './container.css'
})
export class Container {
  view: View = 'list';
  searchTerm = '';
  selectedContact: Contact | null = null;

  contacts: Contact[] = [
  
  ];

  newContact: Contact = this.emptyContact();

  emptyContact(): Contact {
    return { id: 0, name: '', phone: '', email: '', birthday: '', social: '', notes: '' };
  }

  get filteredContacts(): Contact[] {
    const term = this.searchTerm.toLowerCase();
    return this.contacts
      .filter(c => c.name.toLowerCase().includes(term))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  get groupedContacts(): { letter: string; contacts: Contact[] }[] {
    const groups: { [key: string]: Contact[] } = {};
    for (const contact of this.filteredContacts) {
      const letter = contact.name.charAt(0).toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(contact);
    }
    return Object.keys(groups).sort().map(letter => ({ letter, contacts: groups[letter] }));
  }

  showAddForm(): void {
    this.newContact = this.emptyContact();
    this.view = 'add';
  }

  showEditForm(contact: Contact): void {
    this.newContact = { ...contact };
    this.view = 'edit';
  }

  showProfile(contact: Contact): void {
    this.selectedContact = contact;
    this.view = 'profile';
  }

  saveContact(): void {
    if (!this.newContact.name || !this.newContact.phone) return;

    if (this.view === 'edit') {
      const index = this.contacts.findIndex(c => c.id === this.newContact.id);
      if (index > -1) this.contacts[index] = { ...this.newContact };
    } else {
      this.newContact.id = Date.now();
      this.contacts.push({ ...this.newContact });
    }
    this.view = 'list';
  }

  deleteContact(id: number): void {
    this.contacts = this.contacts.filter(c => c.id !== id);
    this.selectedContact = null;
    this.view = 'list';
  }

  cancel(): void {
    this.view = 'list';
  }

  backToList(): void {
    this.view = 'list';
  }
}