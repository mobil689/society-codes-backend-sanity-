export default {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The main title of the event.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'date',
      title: 'Date',
      type: 'date',
      description: 'The date of the event.',
      options: {
        dateFormat: 'MMM DD, YYYY',
      },
      validation: Rule => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'A short description of what the event is about.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'Where the event will be held (e.g., Main Auditorium).',
    },
    {
      name: 'tag',
      title: 'Tag',
      type: 'string',
      description: 'A category tag for the event.',
      options: {
        list: [
          {title: 'Tech', value: 'tech'},
          {title: 'Design', value: 'design'},
          {title: 'Business', value: 'business'},
          {title: 'Social', value: 'social'},
          {title: 'Workshop', value: 'workshop'},
        ],
        layout: 'radio',
      },
      validation: Rule => Rule.required(),
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'A number to sort the events. Lower numbers appear first on the timeline.',
      validation: Rule => Rule.required().integer().min(0),
    },
    {
      name: 'positionX',
      title: 'Horizontal Position (left)',
      type: 'number',
      description: 'The horizontal position in pixels from the left of the timeline (e.g., 200).',
      validation: Rule => Rule.required().integer(),

    },
    {
      name: 'positionY',
      title: 'Vertical Position (top)',
      type: 'number',
      description: 'The vertical position in pixels from the top of the timeline (e.g., 220).',
      validation: Rule => Rule.required().integer(),
    },
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      order: 'order',
    },
    prepare(selection) {
      const {title, date, order} = selection
      const formattedDate = date ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'}) : 'No date';
      return {
        title: `${title} (Order: ${order})`,
        subtitle: formattedDate,
      }
    }
  },
  orderings: [
    {
      title: 'Event Order, Ascending',
      name: 'eventOrderAsc',
      by: [
        {field: 'order', direction: 'asc'}
      ]
    }
  ]
}

