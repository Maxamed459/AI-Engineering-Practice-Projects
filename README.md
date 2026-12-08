# AI Engineering Practice Projects

A collection of projects built while learning and practicing AI engineering. This repository explores AI-powered applications, multilingual experiences, web development, backend systems, and language model integrations.

> Each project has its own Git branch. The `main` branch contains this repository overview; project source code is kept in separate branches.

## Projects

| Project | Branch | Description |
| --- | --- | --- |
| [Somali Guide](https://github.com/Maxamed459/AI-Engineering-Practice-Projects/tree/SomaliGuide) | `SomaliGuide` | An AI-powered Somali travel assistant with a Django backend and React frontend. |

## Somali Guide

Somali Guide is a multilingual travel chat application that helps users discover destinations and plan trips. It is designed to provide practical travel suggestions in Somali and English.

### Features

- Somali and English language support
- AI-powered travel conversations
- Destination and activity recommendations
- Trip itineraries, costs, and travel details
- Markdown-rendered chat responses
- Copyable assistant messages
- Django backend
- React frontend
- Django test coverage

### Technology Stack

- Python
- Django
- Django REST Framework
- JavaScript
- React
- Lucide React
- Markdown rendering
- Git

## Repository Structure

The repository uses branches to keep projects independent:

```text
main
└── Repository documentation

SomaliGuide
└── Somali travel chat application
```

## Viewing a Project

Clone the repository:

```bash
git clone https://github.com/Maxamed459/AI-Engineering-Practice-Projects.git
cd AI-Engineering-Practice-Projects
```

List the available remote branches:

```bash
git branch -r
```

Switch to the Somali Guide project:

```bash
git switch SomaliGuide
```

To create a local tracking branch:

```bash
git switch -c SomaliGuide --track origin/SomaliGuide
```

Return to this repository overview:

```bash
git switch main
```

## Running a Project

Each branch has its own setup instructions and dependencies. After switching to a project branch:

1. Read the branch-specific README, if available.
2. Create the required Python or JavaScript environment.
3. Install the project dependencies.
4. Configure environment variables or API keys.
5. Start the backend and frontend according to the project instructions.

For the Somali Guide branch, the Django setup may look similar to:

```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

On Windows:

```powershell
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Use the project branch for its complete frontend and backend setup instructions.

## Learning Goals

This repository documents practical progress throughout my AI engineering journey. The projects demonstrate skills such as:

- Building AI-powered applications
- Connecting language models to backend APIs
- Developing responsive user interfaces
- Designing REST APIs
- Working with Django and React
- Prompt engineering
- Testing AI application behavior
- Parsing and validating model output
- Supporting multilingual experiences
- Using Git to organize independent projects

## Branching Convention

A separate branch is created for each project:

```text
main        Repository overview
SomaliGuide Travel and tourism chat application
```

New projects can be added using an independent branch:

```bash
git switch main
git switch -c project-name
```

## Contributing

This repository is primarily used for personal learning and portfolio development. Issues and pull requests with suggestions or improvements are welcome.

## License

No license is currently specified. A license can be added once the intended terms for sharing and reuse are decided.

---

Maintained as part of an AI engineering learning journey.