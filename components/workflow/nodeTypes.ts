import StartNode from "./nodes/StartNode";
import EndNode from "./nodes/EndNode";
import FileUploadNode from "./nodes/FileUploadNode";
import ConditionNode from "./nodes/ConditionNode";
import DelayNode from "./nodes/DelayNode";
import WebhookNode from "./nodes/WebhookNode";

import FormSelectorNode from "./nodes/FormSelectorNode";
import FormInputNode from "./nodes/FormInputNode";
import FormValidationNode from "./nodes/FormValidationNode";

import PromptNode from "./nodes/PromptNode";
import AIModelNode from "./nodes/AIModelNode";
import AIOutputNode from "./nodes/AIOutputNode";

import GeneratePDFNode from "./nodes/GeneratePDFNode";
import GenerateDOCXNode from "./nodes/GenerateDOCXNode";
import MergePDFNode from "./nodes/MergePDFNode";

import CloudinaryStorageNode from "./nodes/CloudinaryStorageNode";
import DownloadFileNode from "./nodes/DownloadFileNode";
import DeleteFileNode from "./nodes/DeleteFileNode";

import EmailNode from "./nodes/EmailNode";
import NotificationNode from "./nodes/NotificationNode";
import WebhookActionNode from "./nodes/WebhookActionNode";

export const nodeTypes = {
  start: StartNode,
  end: EndNode,

  condition: ConditionNode,
  delay: DelayNode,
  webhook: WebhookNode,

  formSelector: FormSelectorNode,
  formInput: FormInputNode,
  formValidation: FormValidationNode,

  prompt: PromptNode,
  aiModel: AIModelNode,
  aiOutput: AIOutputNode,

  generatePDF: GeneratePDFNode,
  generateDOCX: GenerateDOCXNode,
  mergePDF: MergePDFNode,

  cloudinaryStorage:
    CloudinaryStorageNode,

  downloadFile:
    DownloadFileNode,

  deleteFile:
    DeleteFileNode,

  email: EmailNode,
  notification:
    NotificationNode,

  webhookAction:
    WebhookActionNode,
     fileUpload: FileUploadNode,
};