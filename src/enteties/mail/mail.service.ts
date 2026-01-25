import { serverInstance } from '@/api';
import { CallUsModalData } from '@/screens/contacts/call-us-screen/types.ts';
import { WriteUsModalData } from '@/screens/contacts/write-us-screen/types.ts';

export class MailService {
  static async postCallMailer (data: CallUsModalData) {
    return await serverInstance.post('callMailer', data)
  }

  static async postWriteMailer (data: WriteUsModalData) {
    return await serverInstance.post('writeMailer', data)
  }
}
