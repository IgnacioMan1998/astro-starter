export interface ModalProps {
  id: string;
  title: string;
  description?: string;
  triggerSelector?: string;
  closeLabel?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  class?: string;
}

export interface DialogProps {
  id: string;
  title: string;
  description?: string;
  triggerSelector?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  class?: string;
}

export interface ConfirmationDialogProps {
  id: string;
  title: string;
  message: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  triggerSelector?: string;
}
