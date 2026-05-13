import React, { Component } from 'react';
import Tooltip from './index';
import Button from '../Button';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Tooltip',
  importPath: 'components/Tooltip',
  previews: [
  {
    name: 'Top',
    description: 'Default placement above trigger',
    render: () =>
    <Tooltip content="Save your changes">
          <Button>Save</Button>
        </Tooltip>

  },
  {
    name: 'Placements',
    description: 'Top, bottom, left, right',
    render: () =>
    <div className="flex items-center gap-6 py-8">
          <Tooltip content="Top" placement="top">
            <Button variant="secondary" size="sm">
              Top
            </Button>
          </Tooltip>
          <Tooltip content="Bottom" placement="bottom">
            <Button variant="secondary" size="sm">
              Bottom
            </Button>
          </Tooltip>
          <Tooltip content="Left" placement="left">
            <Button variant="secondary" size="sm">
              Left
            </Button>
          </Tooltip>
          <Tooltip content="Right" placement="right">
            <Button variant="secondary" size="sm">
              Right
            </Button>
          </Tooltip>
        </div>

  },
  {
    name: 'On text',
    description: 'Wrap any inline element',
    render: () =>
    <p className="font-body text-text-primary">
          Hover the{' '}
          <Tooltip content="Streaks reset at midnight local time.">
            <span className="underline decoration-dotted cursor-help">
              streak rule
            </span>
          </Tooltip>{' '}
          for details.
        </p>

  }]

};
export default previews;