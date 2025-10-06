import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';
import { Contact } from './schemas/contact.schema';

@Injectable()
export class ContactService {
  constructor(
    @InjectModel(Contact.name)
    private contactModel: mongoose.Model<Contact>,
  ) {}

  async create(contactinfo: Contact): Promise<Contact> {
    const contact = await this.contactModel.create(contactinfo);
    return contact;
  }

  async getinfo() {
    const enroll = await this.contactModel.find();
    return enroll;
  }
}
