/**
 * Review carousel component.
 * Displays one review at a time and lets users navigate with prev/next
 * buttons or jump to a random review via "surprise me".
 */
import React, { useState } from 'react';
import people from './data';
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from 'react-icons/fa';

const Review = () => {
  // Tracks which review from the people array is currently shown
  const [index, setIndex] = useState(0);

  // Destructure the active review for easy use in JSX
  const { name, job, image, text } = people[index];

  /**
   * Wraps index around the array so navigation never goes out of bounds.
   * Last item + 1 becomes 0; first item - 1 becomes the last index.
   * @param {number} number - Proposed index value
   * @returns {number} Valid index within [0, people.length - 1]
   */
  const checkNumber = (number) => {
    if (number > people.length - 1) {
      return 0;
    }
    if (number < 0) {
      return people.length - 1;
    }
    return number;
  };

  /** Show the next review (wraps to the first after the last). */
  const nextPerson = () => {
    setIndex((index) => {
      let newIndex = index + 1;
      return checkNumber(newIndex);
    });
  };

  /** Show the previous review (wraps to the last after the first). */
  const prevPerson = () => {
    setIndex((index) => {
      let newIndex = index - 1;
      return checkNumber(newIndex);
    });
  };

  /**
   * Pick a random review, avoiding the one already on screen when possible.
   */
  const randomPerson = () => {
    let randomNumber = Math.floor(Math.random() * people.length);
    if (randomNumber === index) {
      randomNumber = index + 1;
    }
    setIndex(checkNumber(randomNumber));
  };

  return (
    <article className='review'>
      <div className='img-container'>
        <img src={image} alt={name} className='person-img' />
        <span className='quote-icon'>
          <FaQuoteRight />
        </span>
      </div>
      <h4 className='author'>{name}</h4>
      <p className='job'>{job}</p>
      <p className='info'>{text}</p>
      <div className='button-container'>
        <button className='prev-btn' onClick={prevPerson}>
          <FaChevronLeft />
        </button>
        <button className='next-btn' onClick={nextPerson}>
          <FaChevronRight />
        </button>
      </div>
      <button className='random-btn' onClick={randomPerson}>
        surprise me
      </button>
    </article>
  );
};

export default Review;
