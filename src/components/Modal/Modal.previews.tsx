import React, { useState, Component } from 'react';
import Modal from './index';
import Button from '../Button';
import Input from '../Input';
import Text from '../Text';
import type { ComponentPreviewModule } from '../previewTypes';
function BasicDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm action"
        description="This will archive the selected goal."
        footer={
        <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Archive</Button>
          </>
        }>
        
        <Text>Archived items can be restored from your settings later.</Text>
      </Modal>
    </>);

}
function FormDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        New habit
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New habit"
        size="md"
        footer={
        <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Create</Button>
          </>
        }>
        
        <div className="space-y-3">
          <Input label="Name" placeholder="Read before bed" />
          <Input label="Cadence" placeholder="Daily" />
        </div>
      </Modal>
    </>);

}
const previews: ComponentPreviewModule = {
  componentName: 'Modal',
  importPath: 'components/Modal',
  previews: [
  {
    name: 'Confirmation',
    description: 'Title, description, and actions',
    render: () => <BasicDemo />
  },
  {
    name: 'Form modal',
    description: 'Modal containing input fields',
    render: () => <FormDemo />
  }]

};
export default previews;