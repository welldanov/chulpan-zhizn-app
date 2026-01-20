import {serverInstance} from "@src/app/api";
import {CallUsModalData} from "@src/widgets/call-us-modal/types";
import {WriteUsModalData} from "@src/widgets/write-us-modal/types";

export class MailService {
  static async postCallMailer (data: CallUsModalData) {
    return await serverInstance.post('callMailer', data)
  }

  static async postWriteMailer (data: WriteUsModalData) {
    return await serverInstance.post('writeMailer', data)
  }
}
