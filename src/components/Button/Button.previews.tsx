import React, { Component } from 'react';
import Button from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Button',
  importPath: 'components/Button',
  previews: [
  {
    name: 'Primary',
    description: 'Default primary button',
    render: () => <Button>Save changes</Button>
  },
  {
    name: 'Secondary',
    description: 'Lower emphasis action',
    render: () => <Button variant="secondary">Cancel</Button>
  },
  {
    name: 'Ghost',
    description: 'Minimal button for inline actions',
    render: () => <Button variant="ghost">Learn more</Button>
  },
  {
    name: 'Disabled',
    description: 'Disabled state',
    render: () => <Button disabled>Unavailable</Button>
  },
  {
    name: 'Sizes',
    description: 'Small, medium, and large',
    render: () =>
    <div className="flex items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>

  }]

};
export default previews;