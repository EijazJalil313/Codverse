import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import styles from './styles';
import { Header } from '../../CommonComponents';

const LANGUAGE_QA = {
  csharp: [
    {
      question: 'What is C# and where is it commonly used?',
      answer:
        'C# (pronounced C-sharp) is a modern, object-oriented programming language developed by Microsoft. It is primarily used for building desktop applications, web applications with ASP.NET, game development with Unity, and backend services that run on the .NET platform.',
    },
    {
      question: 'What is the difference between a class and an object in C#?',
      answer:
        'A class is a blueprint or template that defines properties and methods. An object is an instance of a class created in memory at runtime. You can create many objects from a single class definition.',
    },
    {
      question: 'What is the purpose of the using keyword in C#?',
      answer:
        'The using keyword is used to include namespaces, so you can access classes without writing their fully qualified names. It is also used in using statements to automatically dispose of unmanaged resources like files and database connections.',
    },
    {
      question: 'What is a value type and a reference type in C#?',
      answer:
        'Value types (like int, float, bool, struct) store data directly in memory and are usually allocated on the stack. Reference types (like class, array, string) store a reference (address) to the actual data, which is stored on the heap.',
    },
  ],
  css: [
    {
      question: 'What is CSS and why is it used?',
      answer:
        'CSS (Cascading Style Sheets) is used to control the presentation of HTML documents. It lets you style elements with colors, fonts, layouts, spacing, animations, and responsive designs, separating structure (HTML) from design (CSS).',
    },
    {
      question: 'What is the difference between class and id selectors in CSS?',
      answer:
        'A class selector (e.g., .button) can be reused on many elements, while an id selector (e.g., #header) should be unique on a page. In the cascade, id selectors have higher specificity than class selectors.',
    },
    {
      question: 'What is the box model in CSS?',
      answer:
        'Every HTML element is treated as a box made of content, padding, border, and margin. Understanding this model helps you control element size, spacing, and layout accurately.',
    },
    {
      question: 'What are media queries?',
      answer:
        'Media queries allow you to apply different styles based on device characteristics such as screen width, height, or orientation. They are essential for building responsive designs that work on mobile, tablet, and desktop.',
    },
  ],
  html: [
    {
      question: 'What is HTML?',
      answer:
        'HTML (HyperText Markup Language) is the standard language for creating the structure of web pages. It uses elements and tags to define headings, paragraphs, images, links, forms, and more.',
    },
    {
      question: 'What is the difference between block-level and inline elements?',
      answer:
        'Block-level elements (like div, h1, p) start on a new line and take up the full width available. Inline elements (like span, a, strong) stay in the same line and only take as much width as needed.',
    },
    {
      question: 'What is semantic HTML and why is it important?',
      answer:
        'Semantic HTML uses meaningful tags like header, nav, main, article, and footer to describe the purpose of content. It improves accessibility, SEO, and code readability.',
    },
    {
      question: 'What is the DOCTYPE declaration?',
      answer:
        'The DOCTYPE declaration tells the browser which version of HTML the page is written in. For modern pages we usually use <!DOCTYPE html>, which activates standards mode in browsers.',
    },
  ],
  javascript: [
    {
      question: 'What is JavaScript used for in web development?',
      answer:
        'JavaScript is a scripting language that adds interactivity and logic to web pages. It can respond to user actions, manipulate the DOM, send network requests, and work with APIs.',
    },
    {
      question: 'What is the difference between var, let, and const?',
      answer:
        'var has function scope and can be re-declared, which can cause bugs. let and const have block scope. let allows reassignment, const does not. In modern JavaScript, let and const are preferred.',
    },
    {
      question: 'What is a callback function?',
      answer:
        'A callback is a function passed as an argument to another function, which is then executed later. Callbacks are commonly used for handling asynchronous operations like timers and network requests.',
    },
    {
      question: 'What is the DOM?',
      answer:
        'The DOM (Document Object Model) is a tree representation of the structure of an HTML document. JavaScript can use the DOM API to read and update elements, attributes, and content on the page.',
    },
  ],
  r: [
    {
      question: 'What is R and where is it used?',
      answer:
        'R is a programming language focused on statistics, data analysis, and visualization. It is widely used in academic research, data science, machine learning experiments, and exploratory data analysis.',
    },
    {
      question: 'How do you create a vector in R?',
      answer:
        'You can create a vector using the c() function, for example: x <- c(1, 2, 3, 4). Vectors are the basic data structure in R.',
    },
    {
      question: 'What is a data frame in R?',
      answer:
        'A data frame is a table-like structure where each column can be of a different type (numeric, character, factor, etc.). It is commonly used to store datasets similar to spreadsheets.',
    },
    {
      question: 'How do you read a CSV file in R?',
      answer:
        'You can use read.csv("file.csv") to load a CSV file into a data frame. You can then inspect it with functions like head(), summary(), and str().',
    },
  ],
  python: [
    {
      question: 'What is Python and why is it popular?',
      answer:
        'Python is a high-level, interpreted programming language known for its simple syntax and readability. It is popular for web development, automation, data science, machine learning, scripting, and more.',
    },
    {
      question: 'What are lists and tuples in Python?',
      answer:
        'Lists and tuples are sequence data types. Lists are mutable (you can change their elements), defined with square brackets []. Tuples are immutable (cannot be changed after creation), defined with parentheses ().',
    },
    {
      question: 'What is PEP 8?',
      answer:
        'PEP 8 is the official style guide for writing Python code. It defines conventions for naming, indentation, line length, and more, helping to keep code consistent and readable.',
    },
    {
      question: 'What is a virtual environment in Python?',
      answer:
        'A virtual environment is an isolated Python environment that has its own installed packages. It helps you manage dependencies per project so that libraries and versions do not conflict.',
    },
  ],
};

const TITLE_MAP = {
  csharp: 'C# Questions & Answers',
  css: 'CSS Questions & Answers',
  html: 'HTML Questions & Answers',
  javascript: 'JavaScript Questions & Answers',
  r: 'R Questions & Answers',
  python: 'Python Questions & Answers',
};

const LanguageQA = props => {
  const theme = useTheme()?.colors;
  const { languageKey } = props?.route?.params || {};
  const data = LANGUAGE_QA[languageKey] || [];
  const title = TITLE_MAP[languageKey] || 'Language Q&A';

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme?.fgColor }]}
    >
      <Header
        navigationProp={props?.navigation}
        back={true}
        title={title}
        menu={true}
      />

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {data.length > 0 ? (
          data.map((item, index) => (
            <View key={index} style={styles.card}>
              <Text
                style={[
                  styles.question,
                  {
                    color: theme?.textColor,
                  },
                ]}
              >
                {index + 1}. {item.question}
              </Text>
              <Text
                style={[
                  styles.answer,
                  {
                    color: theme?.lightTextColor || theme?.textColor,
                  },
                ]}
              >
                {item.answer}
              </Text>
            </View>
          ))
        ) : (
          <Text
            style={[
              styles.emptyText,
              {
                color: theme?.textColor,
              },
            ]}
          >
            Content for this language will be added soon.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default LanguageQA;
