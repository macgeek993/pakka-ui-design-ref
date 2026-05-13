import React, { Component } from 'react';
import Badge from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Badge',
  importPath: 'components/Badge',
  previews: [
  {
    name: 'Variants',
    description: 'All color variants',
    render: () =>
    <div className="flex flex-wrap items-center gap-2">
          <Badge>Neutral</Badge>
          <Badge variant="accent">New</Badge>
          <Badge variant="met">Met</Badge>
          <Badge variant="partial">Partial</Badge>
          <Badge variant="missed">Missed</Badge>
        </div>

  },
  {
    name: 'Sizes',
    description: 'Small and medium',
    render: () =>
    <div className="flex items-center gap-2">
          <Badge size="sm" variant="accent">
            3
          </Badge>
          <Badge size="md" variant="accent">
            12
          </Badge>
        </div>

  },
  {
    name: 'Inline label',
    description: 'Used within other content',
    render: () =>
    <div className="flex items-center gap-2 font-body text-text-primary">
          <span>Status</span>
          <Badge variant="met">Active</Badge>
        </div>

  }]

};
export default previews;