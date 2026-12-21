import React, { useEffect } from 'react';
import { useState } from 'react';
import api from '../api.js';
import { useNavigate } from 'react-router-dom';


function Question() {
  const navigate=useNavigate();
  const [question, setQuestion] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submittingRef = React.useRef(false);
 
  useEffect(() => {
    const getquestion = async () => {
      try {
        const res = await api.get('/question');
        setQuestion(res.data);
      } catch (error) {
        console.error('Login error:', error.response?.data || error.message);
      }
    };
    getquestion();
  }, []);
  if (question.length === 0) {
    return <p className="p-5 text-black">Loading question...</p>;
  }

  const currentQuestion = question[currentIndex];
  const questionId = currentQuestion._id || currentQuestion.id;

 const handleNext = async () => {
 if (submittingRef.current) return;
  if (currentIndex < question.length - 1) {
    setCurrentIndex(currentIndex + 1);
  } else {
  submittingRef.current = true;
  setIsSubmitting(true);
  setSubmitError("");
    try {
      const res = await api.post('/assessment', {
        answers: answers,
      }, { timeout: 110000 });

      console.log('ML Recommendation:', res.data);
      alert("Your test is submitted");
       navigate('/');
    } catch (error) {
      console.error(
        'Assessment error:',
        error.response?.data || error.message
      );
      setSubmitError("Could not confirm submission. Your answers are still here; you can retry.");
    }
    submittingRef.current = false;
    setIsSubmitting(false);
  }
};
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSubmitError("");
    }
  };
  return (
    <>
      <h2 className="text-gray-500 mt-2">
        Answer all 10 question. Your answers will decide the best path after
        12th.
      </h2>
      <div className="h-[340px] w-[850px] mt-2 bg-gray-200 p-5 rounded-2xl">
        <h1 className="mb-8 text-2xl font-bold text-gray-900">
          {currentQuestion.question}
        </h1>
        {isSubmitting && <p role="status" aria-live="polite" className="my-3 text-gray-700">Preparing your recommendation. The service may take a minute to wake up. Please wait.</p>}
        {submitError && <p role="alert" className="my-3 text-red-700">{submitError}</p>}

        <div className="space-y-3">
          {currentQuestion.options?.map((option) => (
            <label
              key={option.id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-white p-3 text-1 text-gray-900 ${
                answers[questionId] === option.id
                  ? 'border-black bg-black'
                  : 'border-gray-200 hover:border-black'
              }`}
            >
              <input
                type="radio"
                disabled={isSubmitting}
                name={`question-${questionId}`}
                value={option.id}
                checked={answers[questionId] === option.id}
                onChange={() =>
                  setAnswers({
                    ...answers,

                    [questionId]: option.id,
                  })
                }
                className="h-3 w-5 accent-black"
              />

              {option.text}
            </label>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between">
          {/* <button
            type="button"
            onClick={() => (window.location.href = '/')}
            className="rounded-xl border border-gray-300  px-5 py-3 font-semibold bg-black text-white  hover:bg-white hover:text-black"
          >
            Back to Home
          </button> */}

          <div className="mt-2 flex items-center justify-between  gap-70 ">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => (window.location.href = '/')}
              className="rounded-xl border border-gray-300 px-5 py-3 font-semibold bg-black text-white hover:bg-white hover:text-black"
            >
              Back to Home
            </button>

            <div className="flex items-center gap-4 mt-1">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={isSubmitting || currentIndex === 0}
                className="rounded-xl border border-gray-300 px-5 py-3 font-semibold bg-black text-white hover:bg-white hover:text-black"
              >
                Previous
              </button>

              <p className="text-center text-gray-500">
                Question {currentIndex + 1} of {question.length}
              </p>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleNext}
                className="rounded-xl px-5 py-3 ml-3 border border-gray-300 font-semibold bg-black text-white hover:bg-white hover:text-black"
              >
                {isSubmitting ? 'Submitting...' : currentIndex === question.length - 1 ? (submitError ? 'Retry' : 'Submit') : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Question;
