import React from 'react'
import cardImage from  "../assets/images/details-img-1.png"
import ActionBar from './ActionBar';
import SectionDivider from './SectionDivider';
import ImageCaption from './ImageCaption';
import NewsLetterCard from './NewsLetterCard';
import ArticleFooter from './ArticleFooter';
import AuthorBio from './AuthorBio';
import TopicCard from "./TopicCard";
import news from "../lib/mockData.json";

const DetailsContent = () => {
  return (
    <>
      <div className="grid grid-cols-12 container ">
        <div className="col-span-1">
          <ActionBar />
        </div>
        <div className="col-span-8">
          Crowds watched solemnly as the body of Rep. John Lewis crossed the
          Edmund Pettus Bridge one final time, 55 years after the civil rights
          icon marched for peace and was met with brutality in Selma, Alabama.
          Body bearers from the U.S. armed forces placed the late Georgia
          congressman and civil rights icon onto a horse-drawn caisson Sunday at
          the Brown Chapel African Methodist Episcopal Church. From there, the
          public were allowed to line up to honor Lewis for about a half-mile to
          the foot of the bridge. Rep. Terri Sewell, D-Al., thanked Lewis’
          family during a ceremony at the chapel for sharing the congressman
          with the public for so many years. “Our nation is better off because
          of John Robert Lewis,” she remarked. “My life is better, Selma is
          better, this nation and this world is better because of John Robert
          Lewis.”
          <SectionDivider />
          <ImageCaption />
          The 16-term lawmaker, often called the conscience of Congress, was a
          giant of the civil rights movement of the 1960s. Lewis was only 25
          when he believed Alabama troopers would kill him on the peaceful march
          for voting rights across the bridge on March 7, 1965, known today as
          “Bloody Sunday.” Lewis suffered a fractured skull and was one of
          dozens of nonviolent protesters who were hospitalized. News coverage
          of the brutal beatings prompted increased pressure on Congress to pass
          the 1965 Voting Rights Act, to bar states from enforcing
          discriminatory laws that had long hindered prospective Black voters.
          And though Lewis is possibly best known for his march in Selma, he had
          already emerged as a leading voice in the fight for equal rights and
          had been arrested a number of times for the cause by that time.
          <NewsLetterCard />
          <ArticleFooter />
          <AuthorBio />
        </div>
        <div className="col-span-3">
          <div className="ml-10">
            <img src={cardImage} alt="" />
            <div className="bg-white p-8 text-lg font-bold">
              Millions rely on emergency pandemic benefits for rent, food, and
              medicine. Now, that lifeline could disappear.
            </div>
          </div>
        </div>
      </div>

      <section id="related-topics" className="pt-8 pb-4 container">
        <p className="text-xl font-medium">Related Topics</p>

        <div className="grid grid-cols-5 gap-5 pt-4">
          {news.slice(0, 5).map((data) => {
            return <TopicCard data={data} />;
          })}
        </div>
      </section>
    </>
  );
}

export default DetailsContent
