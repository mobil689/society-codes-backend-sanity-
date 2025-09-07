// schemas/galleryImage.js
export default {
  name: 'galleryImage',
  title: 'Gallery Image',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true }, validation: Rule => Rule.required() },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Events', value: 'events'},
          {title: 'Team', value: 'team'},
          {title: 'Hackathons', value: 'hackathons'},
          {title: 'Workshops', value: 'workshops'},
          {title: 'Social', value: 'social'},
        ],
        layout: 'radio',
      },
      validation: Rule => Rule.required(),
    },
  ]
}