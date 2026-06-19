import StartNode from "./nodes/StartNode";
import EndNode from "./nodes/EndNode";
import FileUploadNode from "./nodes/FileUploadNode";
import ConditionNode from "./nodes/ConditionNode";
import WebhookNode from "./nodes/WebhookNode";
import FormInputNode from "./nodes/FormInputNode";
import PromptNode from "./nodes/promptNode";
import GeneratePDFNode from "./nodes/GeneratePDFNode";
import EmailNode from "./nodes/EmailNode";

export const nodeTypes = {
  start: StartNode,
  end: EndNode,
  condition: ConditionNode,
  webhook: WebhookNode,
  formInput: FormInputNode,
  prompt: PromptNode,
  generatePDF: GeneratePDFNode,
  email: EmailNode,
  fileUpload: FileUploadNode,
};
