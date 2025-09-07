// schemas/applicant.js
export default {
  name: 'applicant',
  title: 'Applicant',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      readOnly: true, // Make fields read-only in the studio
    },
    {
      name: 'email',
      title: 'Email',
      type: 'email',
      readOnly: true,
    },
    {
      name: 'studentId',
      title: 'Student ID',
      type: 'string',
      readOnly: true,
    },
    {
      name: 'yearOfStudy',
      title: 'Year of Study',
      type: 'number',
      readOnly: true,
    },
    {
      name: 'reasonToJoin',
      title: 'Reason to Join',
      type: 'text',
      readOnly: true,
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Pending', value: 'pending'},
          {title: 'Interviewing', value: 'interviewing'},
          {title: 'Accepted', value: 'accepted'},
          {title: 'Rejected', value: 'rejected'},
        ],
      },
      initialValue: 'pending',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'email',
      status: 'status',
    },
    prepare(selection) {
      const {title, subtitle, status} = selection
      return {
        title: title,
        subtitle: `${subtitle} - Status: ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      }
    },
  },
}
