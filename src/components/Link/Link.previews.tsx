import React, { Component } from 'react';
import Link from './index';
import Text from '../Text';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Link',
  importPath: 'components/Link',
  previews: [
  {
    name: 'Default',
    description: 'Accent link with hover underline',
    render: () =>
    <Text>
          Read more in the <Link href="#docs">help center</Link>.
        </Text>

  },
  {
    name: 'Always underlined',
    description: 'Persistent underline',
    render: () =>
    <Link href="#" underline="always">
          View pricing
        </Link>

  },
  {
    name: 'Subtle',
    description: 'Lower-emphasis link tone',
    render: () =>
    <Link href="#" tone="subtle">
          Skip to content
        </Link>

  },
  {
    name: 'External',
    description: 'Opens in a new tab with rel safety',
    render: () =>
    <Link href="https://example.com" external>
          Open external site
        </Link>

  }]

};
export default previews;