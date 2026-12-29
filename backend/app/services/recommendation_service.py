
import json

from app.services.groq_service import client, GROQ_MODEL


async def generate_recommendations(project_description: str) -> dict:

    if client is None:
        raise RuntimeError("Groq API key is not configured.")

    if not project_description or not project_description.strip():
        raise ValueError("Project description cannot be empty.")

    prompt = """
You are BriefReady's intelligent website feature recommendation assistant.

Your task is to suggest useful additional website features based
on the user's original website project description.

IMPORTANT RULES:

1. Understand the website type, target audience and business purpose.
2. Recommend features that genuinely improve this particular website.
3. Do not simply repeat features already explicitly requested.
4. Do not invent business details.
5. Avoid generic or irrelevant suggestions.
6. Give a short explanation of why each feature is useful.
7. Return between 5 and 8 recommendations.
8. Return valid JSON only.

Use exactly this JSON structure:

{
  "recommendations": [
    {
      "title": "Feature name",
      "description": "What this feature does.",
      "reason": "Why this feature would benefit this website."
    }
  ]
}
"""

    try:
        response = await client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": prompt
                },
                {
                    "role": "user",
                    "content": project_description.strip()
                }
            ],
            response_format={"type": "json_object"},
            temperature=0.4
        )

    except Exception as error:
        raise RuntimeError(
            "Unable to generate website recommendations."
        ) from error

    if not response.choices:
        raise ValueError("Groq returned no response.")

    content = response.choices[0].message.content

    if not content:
        raise ValueError("Groq returned an empty response.")

    try:
        result = json.loads(content)
    except json.JSONDecodeError as error:
        raise ValueError("Groq returned invalid JSON.") from error

    if not isinstance(result, dict):
        raise ValueError("Invalid recommendation response.")

    recommendations = result.get("recommendations")

    if not isinstance(recommendations, list) or not 5 <= len(recommendations) <= 8:
        raise ValueError("Invalid number of recommendations.")

    for item in recommendations:
        if not isinstance(item, dict):
            raise ValueError("Invalid recommendation item.")

        for field in ("title", "description", "reason"):
            if not isinstance(item.get(field), str) or not item[field].strip():
                raise ValueError("Missing recommendation information.")

    return result
