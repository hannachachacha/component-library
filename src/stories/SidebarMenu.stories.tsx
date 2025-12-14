import type { Meta } from '@storybook/react';
import { SidebarMenu } from '../components/SidebarMenu/SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
};
export default meta;

const oneLevelItems = [
  { label: 'Dashboard' },
  { label: 'Settings' },
];

const twoLevelItems = [
  { label: 'Home' },
  {
    label: 'Products',
    children: [
      { label: 'Phones' },
      { label: 'Laptops' },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'Team' },
      { label: 'Company' },
    ],
  },
];

export const OneLevel = () => <SidebarMenu items={oneLevelItems} />;
export const TwoLevel = () => <SidebarMenu items={twoLevelItems} />;
