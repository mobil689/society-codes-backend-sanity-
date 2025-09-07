// sanity.config.js
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import teamMember from './schemas/teamMember'
import galleryImage from './schemas/galleryImage'
import applicant from './schemas/applicant'
import event from './schemas/event'// <-- Import the new schema

export default defineConfig({
  name: 'default',
  title: 'Algorythms Society Content',
  projectId: 'tynbb576', // This is your project ID
  dataset: 'production',
  plugins: [structureTool()],
  schema: {
    types: [teamMember, galleryImage , applicant , event], // This tells Sanity to use your new schemas
  },
})
