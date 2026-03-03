with open(r'c:\Users\vishr\OneDrive\Desktop\vish\style.css') as f:
    lines = f.readlines()

depth = 0
for i, line in enumerate(lines, 1):
    if depth == 0 and '{' in line and '}' not in line:
        print(f'Line {i}: {line.rstrip()[:100]}')
    depth += line.count('{') - line.count('}')
