import { JSX } from 'react';
import Hero from '../../components/Hero.js';
import Footer from './Footer.js';
import LinkRouter from '../../elements/LinkRouter.js';
import { SectionLinks } from '../../lib/LinkAndLoaderInterface.js';
import styleIt from '../../components/styleIt.js';
import Paper from '../../components/uiElements/Paper.js';
import List from '../../components/uiElements/List.js';
import ListItem from '../../components/uiElements/ListItem.js';
import ListItemText from '../../components/uiElements/ListItemText.js';
import Container from '../../components/uiElements/Container.js';
import Typography from '../../components/uiElements/Typography.js';

const paperStyles = styleIt(() => ({
  wrapper: {
    backgroundImage: 'url(/printables-bg2.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    margin: [-76, 0],
    minHeight: 'calc(100vh - 64px)',
  },
  mainContent: {
    padding: 32,
    maxWidth: 500,
    margin: '0 auto',
  },
  list: {
    marginLeft: -16,
    marginRight: -16,
  },
}));

interface LinkMap {
  mathLinks: SectionLinks;
}

interface HomePageProps {
  linkMap: LinkMap;
}

function sectionLinksToListItem(links: SectionLinks): Array<JSX.Element> {
  return Array.from(links.entries()).map(([path, { text }]) => (
    <ListItem key={path}>
      <ListItemText>
        <LinkRouter to={path}>{text}</LinkRouter>
      </ListItemText>
    </ListItem>
  ));
}

function HomePage({ linkMap }: HomePageProps): JSX.Element {
  const { mathLinks } = linkMap;
  const classes = paperStyles();
  return (
    <div className={classes.wrapper}>
      <Hero title="Printables" subtitle="Printable Materials for Education" />
      <Container>
        <Paper className={classes.mainContent}>
          <Typography variant="h4" component="h2">Math Worksheets</Typography>
          <List className={classes.list} aria-label="Worksheets">
            {sectionLinksToListItem(mathLinks)}
          </List>
          <Typography variant="h4" component="h2">Miscellaneous</Typography>
          <List className={classes.list}>
            <ListItem>
              <ListItemText secondary="Generate a printable calendar for the month">
                <LinkRouter to="/calendar">Calendar</LinkRouter>
              </ListItemText>
            </ListItem>
          </List>
        </Paper>
        <Footer />
      </Container>
    </div>
  );
}

export default HomePage;
