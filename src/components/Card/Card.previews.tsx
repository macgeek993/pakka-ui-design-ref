import React, { Component } from 'react';
import Card from './index';
import Text from '../Text';
import Button from '../Button';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Card',
  importPath: 'components/Card',
  previews: [
  {
    name: 'Simple',
    description: 'Padded container with content',
    render: () =>
    <Card className="w-80">
          <Text variant="h3">Daily check-in</Text>
          <Text tone="secondary" className="mt-1">
            A small reflection to start the day.
          </Text>
        </Card>

  },
  {
    name: 'With sections',
    description: 'Header, body, and footer composition',
    render: () =>
    <Card className="w-96">
          <Card.Header>
            <Text variant="h3">Weekly goal</Text>
            <Text variant="bodySm" tone="secondary">
              Updated Tuesday
            </Text>
          </Card.Header>
          <Card.Body>
            <Text>
              Read for 20 minutes each evening and journal one thought.
            </Text>
          </Card.Body>
          <Card.Footer>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
            <Button size="sm">Mark complete</Button>
          </Card.Footer>
        </Card>

  },
  {
    name: 'Elevated',
    description: 'Subtle shadow lift',
    render: () =>
    <Card elevated className="w-80">
          <Text variant="h3">Floating card</Text>
          <Text tone="secondary" className="mt-1">
            Use sparingly for promoted content.
          </Text>
        </Card>

  }]

};
export default previews;