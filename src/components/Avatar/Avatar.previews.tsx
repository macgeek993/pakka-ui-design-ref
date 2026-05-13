import React, { Component } from 'react';
import Avatar from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Avatar',
  importPath: 'components/Avatar',
  previews: [
  {
    name: 'With image',
    description: 'Loaded profile photo',
    render: () =>
    <Avatar
      name="Yashvi Patel"
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face" />


  },
  {
    name: 'Fallback initials',
    description: 'No image provided',
    render: () =>
    <div className="flex items-center gap-3">
          <Avatar name="Yashvi Patel" />
          <Avatar name="Alex" />
          <Avatar />
        </div>

  },
  {
    name: 'Sizes',
    description: 'Sm, md, lg, xl',
    render: () =>
    <div className="flex items-end gap-3">
          <Avatar name="Yashvi Patel" size="sm" />
          <Avatar name="Yashvi Patel" size="md" />
          <Avatar name="Yashvi Patel" size="lg" />
          <Avatar name="Yashvi Patel" size="xl" />
        </div>

  }]

};
export default previews;