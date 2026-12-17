import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Settings,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LinkMap } from '../lib/linkMap.js';
import { SectionLinks } from '../lib/LinkAndLoaderInterface.js';
import ListItemLink from './ListItemLink.js';
import styleIt from './styleIt.js';
import Box from './uiElements/Box.js';
import Collapse from './uiElements/Collapse.js';
import Drawer from './uiElements/Drawer.js';
import IconButton from './uiElements/IconButton.js';
import List from './uiElements/List.js';
import ListItem from './uiElements/ListItem.js';
import ListItemIcon from './uiElements/ListItemIcon.js';
import ListItemText from './uiElements/ListItemText.js';
import Divider from './uiElements/Divider.js';

interface LinkMapToggle {
  mathLinksOpen: boolean;
  miscLinksOpen: boolean;
}

type LinkMapToggleKey = keyof LinkMapToggle;

const styles = styleIt(() => ({
  nested: {
    paddingLeft: 30,
  },
}));

function nestedLinks(links: SectionLinks): JSX.Element[] {
  const classes = styles();
  return Array.from(links.entries()).map(([path, { text }]) => (
    <ListItem
      button
      key={path}
      component={ListItemLink}
      to={path}
      className={classes.nested}
    >
      <ListItemText>{text}</ListItemText>
    </ListItem>
  ));
}

interface ExpandableLinksProps {
  toggle: () => void;
  open: boolean;
  label: string;
  links: SectionLinks;
}

function ExpandableLinks({
  toggle, open, label, links,
}: ExpandableLinksProps): JSX.Element {
  return (
    <>
      <ListItem button onClick={toggle}>
        <ListItemText>{label}</ListItemText>
        {open ? <ChevronUp /> : <ChevronDown />}
      </ListItem>
      <Collapse in={open}>
        <List>
          {nestedLinks(links)}
        </List>
      </Collapse>
    </>
  );
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  linkMap: LinkMap;
}

function Sidebar({ open, onClose, linkMap }: SidebarProps): JSX.Element {
  const { mathLinks, miscLinks } = linkMap;
  const [openLinks, setOpenLinks] = useState<LinkMapToggle>({
    mathLinksOpen: false,
    miscLinksOpen: false,
  });

  const toggleLinksOpen = (key: LinkMapToggleKey) => () => {
    setOpenLinks({
      ...openLinks,
      [key]: !openLinks[key],
    });
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
    // variant="persistent"
    >
      <Box>
        <IconButton onClick={onClose} aria-label="Close Menu" size="large" color="inherit">
          <ArrowLeft />
        </IconButton>
      </Box>
      <Divider dark />
      <nav aria-label="Sidebar Navigation">
        <List component="div">
          <ExpandableLinks
            label="Math Worksheets"
            toggle={toggleLinksOpen('mathLinksOpen')}
            links={mathLinks}
            open={openLinks.mathLinksOpen}
          />
          <ExpandableLinks
            label="Miscellaneous"
            toggle={toggleLinksOpen('miscLinksOpen')}
            links={miscLinks}
            open={openLinks.miscLinksOpen}
          />
          <Divider dark />

          <ListItem
            button
            component={Link}
            to="/settings"
          >
            <ListItemIcon>
              <Settings />
            </ListItemIcon>
            <ListItemText>Settings</ListItemText>
          </ListItem>
        </List>
      </nav>
    </Drawer>
  );
}

export default Sidebar;
