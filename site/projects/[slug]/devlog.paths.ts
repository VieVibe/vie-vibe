import { projectsSource } from '../../projects.source'

export default {
  paths() {
    return projectsSource.flatMap((project) => project.slug ? [{
      params: { slug: project.slug },
      content: [
        '---',
        `title: ${JSON.stringify(`${project.name} 开发日志`)}`,
        `description: ${JSON.stringify(project.logIntro)}`,
        ...(project.cover ? [`image: ${JSON.stringify(project.cover.src)}`] : []),
        'aside: false',
        'lastUpdated: false',
        '---',
      ].join('\n'),
    }] : [])
  },
}
