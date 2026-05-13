import React, { Component } from 'react';
import Input from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Input',
  importPath: 'components/Input',
  previews: [
  {
    name: 'Default',
    description: 'Labeled text input',
    render: () =>
    <div className="w-72">
          <Input label="Email" placeholder="you@example.com" />
        </div>

  },
  {
    name: 'With helper text',
    description: 'Helper guidance below the field',
    render: () =>
    <div className="w-72">
          <Input
        label="Display name"
        placeholder="Yashvi"
        helperText="This is visible to other members." />
      
        </div>

  },
  {
    name: 'Error state',
    description: 'Invalid value with message',
    render: () =>
    <div className="w-72">
          <Input
        label="Password"
        type="password"
        defaultValue="abc"
        errorText="Must be at least 8 characters." />
      
        </div>

  },
  {
    name: 'Disabled',
    description: 'Read-only/disabled field',
    render: () =>
    <div className="w-72">
          <Input label="Workspace" defaultValue="Yashvi's Workspace" disabled />
        </div>

  }]

};
export default previews;