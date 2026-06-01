
import os
import re

directory = 'backend/src/main/java/com/project'
for root, dirs, files in os.walk(directory):
    for file in files:
        if file.endswith('.java'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            if 'lombok' in content or '@Data' in content or '@Getter' in content or '@Builder' in content:
                # Remove imports
                content = re.sub(r'import lombok\..*?;\n', '', content)
                # Remove annotations
                content = re.sub(r'@Data\n', '', content)
                content = re.sub(r'@Getter\n', '', content)
                content = re.sub(r'@Setter\n', '', content)
                content = re.sub(r'@NoArgsConstructor\n', '', content)
                content = re.sub(r'@AllArgsConstructor\n', '', content)
                content = re.sub(r'@Builder\n', '', content)
                
                with open(filepath, 'w') as f:
                    f.write(content)
                
                print(f"Removed lombok from {filepath}")
