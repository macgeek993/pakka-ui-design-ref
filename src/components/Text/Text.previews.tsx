import React, { Component } from 'react';
import Text from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Text',
  importPath: 'components/Text',
  previews: [
  {
    name: 'Headings',
    description: 'Serif heading scale',
    render: () =>
    <div className="space-y-2">
          <Text variant="display">Soft Dusk</Text>
          <Text variant="h1">A calmer space</Text>
          <Text variant="h2">Section title</Text>
          <Text variant="h3">Subsection</Text>
        </div>

  },
  {
    name: 'Body',
    description: 'Body and caption sizes',
    render: () =>
    <div className="space-y-2 max-w-md">
          <Text variant="bodyLg">Large body for intros and lead-ins.</Text>
          <Text variant="body">
            Default body copy for paragraphs and most reading contexts.
          </Text>
          <Text variant="bodySm" tone="secondary">
            Smaller secondary text for metadata.
          </Text>
          <Text variant="caption" tone="subtle">
            CAPTION · UPDATED 12 MAY
          </Text>
        </div>

  },
  {
    name: 'Tones',
    description: 'Color emphasis variants',
    render: () =>
    <div className="space-y-1">
          <Text tone="primary">Primary tone</Text>
          <Text tone="secondary">Secondary tone</Text>
          <Text tone="subtle">Subtle tone</Text>
          <Text tone="accent">Accent tone</Text>
        </div>

  }]

};
export default previews;