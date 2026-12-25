//src/pages/links.jsx
import React from "react";
import { Helmet } from "react-helmet";
import Layout from "../layout/Layout";
import styled from "@emotion/styled";

import config from "../../data/SiteConfig";
import {
  CvIcon,
  GithubIcon,
  LinkedinIcon,
  RssIcon,
  VissuIcon,
} from "../components/Footer/components/Icons";
import { useHasQueryParam } from "../hooks/useHasQueryParam";

const LinksHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  img {
    height: 150px;
    width: auto;
    border-radius: 50%;
    margin-left: 0px;
  }
`;

const LinksContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
`;

const LinkWrapper = styled.div`
  width: 100%;
  max-width: 470px;
  background-color: ${(props) => props.theme.highContrastBg};
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(props) => props.theme.backgroundColor};
  }
`;

const LinkContent = styled.a`
  display: flex;
  gap: 1rem;
  align-items: center;
  text-decoration: none;
  color: inherit;
  width: 100%;
  padding: 1rem;
  border: none;
  border-bottom: none;
  box-shadow: none;

  svg {
    width: 42px;
    height: 42px;
    flex-shrink: 0;
  }

  p {
    margin: 0;
  }

  &:hover {
    text-decoration: none;
  }
`;

const CvLinks = () => (
  <>
    <LinkWrapper>
      <LinkContent
        href="/cv"
        hrefLang="en"
        target="_blank"
        rel="noopener noreferrer"
      >
        <CvIcon />
        <p>My CV (English)</p>
      </LinkContent>
    </LinkWrapper>
    <LinkWrapper>
      <LinkContent
        href="/cv_spanish"
        hrefLang="es"
        target="_blank"
        rel="noopener noreferrer"
      >
        <CvIcon />
        <p lang="es">Mi CV (español)</p>
      </LinkContent>
    </LinkWrapper>
  </>
);

const LinksPage = ({ location }) => {
  // The CV links only show at /links/?cv
  const showCv = useHasQueryParam(location.search, "cv");

  return (
    <Layout>
      <Helmet title={`Links | ${config.siteTitle}`} />

      <LinksHeader>
        <img src="/myself.jpg" alt="Diego Marigno" />
        <h1>Diego Marigno</h1>
        <h2>Product Engineer</h2>
        <p>Full-Stack Development &amp; Applied AI</p>
      </LinksHeader>

      <LinksContainer>
        <LinkWrapper>
          <LinkContent href="/">
            <RssIcon />
            <p>My blog</p>
          </LinkContent>
        </LinkWrapper>
        {showCv && <CvLinks />}
        <LinkWrapper>
          <LinkContent
            href="https://vissu.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <VissuIcon />
            <p>Vissu – My Financial App</p>
          </LinkContent>
        </LinkWrapper>
        <LinkWrapper>
          <LinkContent
            href="https://github.com/marigno"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon />
            <p>GitHub</p>
          </LinkContent>
        </LinkWrapper>
        <LinkWrapper>
          <LinkContent
            href="https://www.linkedin.com/in/diego-marigno"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon />
            <p>LinkedIn</p>
          </LinkContent>
        </LinkWrapper>
      </LinksContainer>
    </Layout>
  );
};

export default LinksPage;
