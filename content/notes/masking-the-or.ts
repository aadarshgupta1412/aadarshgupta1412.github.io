import type { Note } from './types';

export const maskingTheOr: Note = {
  slug: 'masking-the-or',
  title: 'What should a surgical camera show?',
  date: '2022-08-15',
  updated: '2026-12-25',
  excerpt: 'A summer at Medtronic on privacy in the operating room, robot arms that can’t see each other, and a patent application.',
  tags: ['computer vision', 'surgical robotics'],
  sections: [
    {
      paragraphs: [
        'In keyhole surgery, the surgeon works through small openings and watches through a thin camera. Those videos are useful for training and for reviewing what happened. But the camera doesn’t spend the whole operation inside the patient.',
        'When it comes out, it’s suddenly filming a room full of people who may not want to be in the recording. I spent the summer of 2022 at Medtronic in Hyderabad on that problem, and on a second one about robot arms.',
      ],
    },
    {
      heading: 'Hiding the room, live',
      paragraphs: [
        'The usual approach is to record everything, upload it, and remove the private parts later. That means storing and sending a lot of video you never wanted, some of it sensitive.',
        'We worked on masking it at the source. The camera enters the body through a tube called a trocar. If a sensor there can tell whether the camera is inside or out, the software knows when to start masking, and private details can be removed before the video is saved anywhere.',
        'The work became part of a US patent application with Medtronic, with K V S Manoj Kumar Vadali and Sai Gautham Ravipati.',
      ],
    },
    {
      heading: 'Arms that can’t see each other',
      paragraphs: [
        'The second problem was HUGO, Medtronic’s surgical robot. Its arms stand around the patient and can get in each other’s way, and the surgeon at the console can’t always see where they all are.',
        'Robotic surgery needs this kind of care. A study of 14 years of reports to the US regulator counted 8,061 device malfunctions across all systems [1].',
        'I looked at how to track the arms in real time without covering them in sensors, since each one adds cost. No single sensor was enough. Radio ranging gives distances but no shape. A laser scanner gives shape, but only of the nearest surface. So the design combined them. I also built a small working model with a 2D laser scanner that redrew the objects in front of it.',
      ],
    },
  ],
  references: [
    {
      title: 'Adverse Events in Robotic Surgery: A Retrospective Study of 14 Years of FDA Data',
      source: 'Alemzadeh et al., 2016',
      url: 'https://doi.org/10.1371/journal.pone.0151470',
    },
  ],
  links: [
    { text: 'Report', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/blob/main/Presentations/2019EE0451_Technical_Report.pdf' },
    { text: 'Code', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/' },
    {
      text: 'Letter of recommendation',
      url: 'https://drive.google.com/file/d/1K6I-O4OPIWpBWJfTDMUIqwAMENpbCahA/view?usp=sharing',
    },
  ],
};
