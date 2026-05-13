import React, { Component } from 'react';
import Select from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const cadenceOptions = [
{
  label: 'Daily',
  value: 'daily'
},
{
  label: 'Weekdays',
  value: 'weekdays'
},
{
  label: 'Weekly',
  value: 'weekly'
},
{
  label: 'Custom',
  value: 'custom'
}];

const previews: ComponentPreviewModule = {
  componentName: 'Select',
  importPath: 'components/Select',
  previews: [
  {
    name: 'Default',
    description: 'With placeholder',
    render: () =>
    <div className="w-72">
          <Select
        label="Cadence"
        placeholder="Choose a cadence"
        options={cadenceOptions} />
      
        </div>

  },
  {
    name: 'With value',
    description: 'Pre-selected option and helper text',
    render: () =>
    <div className="w-72">
          <Select
        label="Cadence"
        defaultValue="daily"
        helperText="You can change this any time."
        options={cadenceOptions} />
      
        </div>

  },
  {
    name: 'Error state',
    description: 'Invalid selection',
    render: () =>
    <div className="w-72">
          <Select
        label="Cadence"
        placeholder="Choose a cadence"
        errorText="Please pick a cadence."
        options={cadenceOptions} />
      
        </div>

  },
  {
    name: 'Disabled',
    description: 'Whole control disabled',
    render: () =>
    <div className="w-72">
          <Select
        label="Cadence"
        defaultValue="weekly"
        disabled
        options={cadenceOptions} />
      
        </div>

  }]

};
export default previews;