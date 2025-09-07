// schemas/teamMember.js
export default {
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: Rule => Rule.required() },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'A number to sort the members by (e.g., 1 for President, 2 for VP, etc.). Lower numbers appear first.',
      validation: Rule => Rule.required().integer().positive(),
    },
    { name: 'role', title: 'Role', type: 'string', validation: Rule => Rule.required() },
    { name: 'image', title: 'Profile Image', type: 'image', options: { hotspot: true } },
    { name: 'linkedin', title: 'LinkedIn URL', type: 'url' },
    { name: 'instagram', title: 'Instagram URL', type: 'url' },
    { name: 'pokemonImg', title: 'Pokemon Sprite URL', type: 'url' },
    { name: 'isCoreTeam', title: 'Part of Core Team?', type: 'boolean', initialValue: false },
    { name: 'isDepartmentHead', title: 'Is a Department Head/Sub-Head?', type: 'boolean', initialValue: false },
    { name: 'department', title: 'Department', type: 'string', hidden: ({parent}) => !parent.isDepartmentHead },
  ]
}