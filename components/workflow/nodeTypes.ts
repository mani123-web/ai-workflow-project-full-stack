import StartNode from "./nodes/StartNode";
import EndNode from "./nodes/EndNode";
import FormInputNode from "./nodes/FormInputNode";

import FileUploadNode from "./nodes/FileUploadNode";
import GeneratePDFNode from "./nodes/GeneratePDFNode";
import WebhookNode from "./nodes/WebhookNode";
import ConditionNode from "./nodes/ConditionNode";
import EmailNode from "./nodes/EmailNode";
import PromptNode from "./nodes/PromptNode";

export const nodeTypes = {
  start: StartNode,
  formInput: FormInputNode,
  fileUpload: FileUploadNode,
  generatePDF: GeneratePDFNode,
  webhook: WebhookNode,
  condition: ConditionNode,
  email: EmailNode,
  end: EndNode,
  prompt: PromptNode,
};