import { useState, useEffect } from "react";

import "./QuoteGenerator.css";

export default function QuoteGenerator() {
	const quotes = [
		{
			sentence:
				"You can't use up creativity. The more you use, the more you have.",
			author: "Maya Angelou",
		},
		{
			sentence: "The best way to predict the future is to create it.",
			author: "Peter Drucker",
		},
		{
			sentence:
				"Let us pick up our books and our pens, they are the most powerful weapons.",
			author: "Malala Yousafzai",
		},
		{
			sentence: "The only way to do great work is to love what you do.",
			author: "Steve Jobs",
		},
		{
			sentence: "It always seems impossible until it’s done.",
			author: "Nelson Mandela",
		},
		{
			sentence: "I am not afraid... I was born to do this.",
			author: "Joan of Arc",
		},
		{
			sentence: "Believe you can and you’re halfway there.",
			author: "Theodore Roosevelt",
		},
		{
			sentence: "Act as if what you do makes a difference. It does.",
			author: "William James",
		},
		{
			sentence:
				"Success is not final, failure is not fatal: It is the courage to continue that counts.",
			author: "Winston S. Churchill",
		},
		{
			sentence:
				"The only limit to our realization of tomorrow will be our doubts of today.",
			author: "Franklin D. Roosevelt",
		},
		{
			sentence: "You miss 100% of the shots you don’t take.",
			author: "Wayne Gretzky",
		},
		{
			sentence:
				"The future belongs to those who believe in the beauty of their dreams.",
			author: "Eleanor Roosevelt",
		},
		{
			sentence: "It is never too late to be what you might have been.",
			author: "George Eliot",
		},
		{
			sentence: "Everything you’ve ever wanted is on the other side of fear.",
			author: "George Addair",
		},
		{
			sentence:
				"Do not wait to strike till the iron is hot; but make it hot by striking.",
			author: "William Butler Yeats",
		},
		{
			sentence:
				"The only person you are destined to become is the person you decide to be.",
			author: "Ralph Waldo Emerson",
		},
		{
			sentence: "What we think, we become.",
			author: "Buddha",
		},
		{
			sentence: "The greatest wealth is to live content with little.",
			author: "Plato",
		},
		{
			sentence:
				"Success is not the absence of obstacles, but the courage to push through them.",
			author: "Josh Shipp",
		},
		{
			sentence:
				"You don’t have to be great to start, but you have to start to be great.",
			author: "Zig Ziglar",
		},
		{
			sentence: "Life is 10% what happens to us and 90% how we react to it.",
			author: "Charles R. Swindoll",
		},
		{
			sentence: "The best revenge is massive success.",
			author: "Frank Sinatra",
		},
		{
			sentence: "Act as if what you do makes a difference. It does.",
			author: "William James",
		},
		{
			sentence: "The secret of getting ahead is getting started.",
			author: "Mark Twain",
		},
		{
			sentence: "Dream big and dare to fail.",
			author: "Norman Vaughan",
		},
		{
			sentence:
				"The only thing standing between you and your goal is the story you keep telling yourself.",
			author: "Jordan Belfort",
		},
		{
			sentence:
				"Keep your face always toward the sunshine, and shadows will fall behind you.",
			author: "Walt Whitman",
		},
		{
			sentence: "If opportunity doesn’t knock, build a door.",
			author: "Milton Berle",
		},
		{
			sentence: "The way to get started is to quit talking and begin doing.",
			author: "Walt Disney",
		},
		{
			sentence:
				"Your time is limited, so don’t waste it living someone else’s life.",
			author: "Steve Jobs",
		},
		{
			sentence:
				"Challenges are what make life interesting and overcoming them is what makes life meaningful.",
			author: "Joshua J. Marine",
		},
		{
			sentence: "The greatest risk is not taking any risk.",
			author: "Mark Zuckerberg",
		},
		{
			sentence: "Believe you can and you're halfway there.",
			author: "Theodore Roosevelt",
		},
		{
			sentence: "The purpose of our lives is to be happy.",
			author: "Dalai Lama",
		},
		{
			sentence: "Don't let yesterday take up too much of today.",
			author: "Will Rogers",
		},
		{
			sentence:
				"You are never too old to set another goal or to dream a new dream.",
			author: "C.S. Lewis",
		},
		{
			sentence:
				"What you get by achieving your goals is not as important as what you become by achieving your goals.",
			author: "Zig Ziglar",
		},
		{
			sentence:
				"The only way to discover the limits of the possible is to go beyond them into the impossible.",
			author: "Arthur C. Clarke",
		},
		{
			sentence: "It always seems impossible until it's done.",
			author: "Nelson Mandela",
		},
		{
			sentence:
				"The best time to plant a tree was 20 years ago. The second best time is now.",
			author: "Chinese Proverb",
		},
		{
			sentence: "Turn your wounds into wisdom.",
			author: "Oprah Winfrey",
		},
		{
			sentence: "Do one thing every day that scares you.",
			author: "Eleanor Roosevelt",
		},
		{
			sentence:
				"Success is walking from failure to failure with no loss of enthusiasm.",
			author: "Winston Churchill",
		},
		{
			sentence: "The only true wisdom is in knowing you know nothing.",
			author: "Socrates",
		},
		{
			sentence: "Life is either a daring adventure or nothing at all.",
			author: "Helen Keller",
		},
		{
			sentence:
				"The man who moves a mountain begins by carrying away small stones.",
			author: "Confucius",
		},
		{
			sentence: "Happiness is not by chance, but by choice.",
			author: "Jim Rohn",
		},
		{
			sentence:
				"You don't have to see the whole staircase, just take the first step.",
			author: "Martin Luther King Jr.",
		},
		{
			sentence:
				"The difference between ordinary and extraordinary is that little extra.",
			author: "Jimmy Johnson",
		},
		{
			sentence: "What we fear doing most is usually what we most need to do.",
			author: "Tim Ferriss",
		},
		{
			sentence:
				"The only place where success comes before work is in the dictionary.",
			author: "Vidal Sassoon",
		},
		{
			sentence: "Be the change that you wish to see in the world.",
			author: "Mahatma Gandhi",
		},
		{
			sentence: "If you want to lift yourself up, lift up someone else.",
			author: "Booker T. Washington",
		},
		{
			sentence:
				"The harder you work for something, the greater you’ll feel when you achieve it.",
			author: "Unknown",
		},
		{
			sentence: "Don’t be afraid to give up the good to go for the great.",
			author: "John D. Rockefeller",
		},
		{
			sentence:
				"The greatest discovery of all time is that a person can change his future by merely changing his attitude.",
			author: "Oprah Winfrey",
		},
		{
			sentence:
				"You can’t go back and change the beginning, but you can start where you are and change the ending.",
			author: "C.S. Lewis",
		},
		{
			sentence:
				"The only limit to our realization of tomorrow is our doubts of today.",
			author: "Franklin D. Roosevelt",
		},
		{
			sentence: "Strive not to be a success, but rather to be of value.",
			author: "Albert Einstein",
		},
		{
			sentence: "Life shrinks or expands in proportion to one’s courage.",
			author: "Anais Nin",
		},
		{
			sentence:
				"The secret of success is to do the common thing uncommonly well.",
			author: "John D. Rockefeller Jr.",
		},
	];
	const [quote, setQuote] = useState(quotes[0]);

	function generateQuote(e) {
		if (e.key === " " || e.key === "Space" || e.type === "touchstart") {
			const randomIndex = Math.floor(Math.random() * quotes.length);
			setQuote(quotes[randomIndex]);
		}
	}

	useEffect(() => {
		document.addEventListener("keydown", generateQuote);
		document.addEventListener("touchstart", generateQuote);

		return () => {
			document.removeEventListener("keydown", generateQuote);
			document.removeEventListener("touchstart", generateQuote);
		};
	}, []);

	return (
		<>
			<div className="quote" key={quote.sentence}>
				<p className="quote__sentence">{quote.sentence}</p>
				<p className="quote__author">{quote.author}</p>
			</div>
		</>
	);
}
