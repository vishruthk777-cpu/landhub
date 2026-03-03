with open(r'c:\Users\vishr\OneDrive\Desktop\vish\style.css', 'r', encoding='utf-8') as f:
    lines = f.readlines()

depth = 0
for i, line in enumerate(lines, 1):
    old_depth = depth
    depth += line.count('{') - line.count('}')
    
    if i >= 5070 and i <= 5085:
        print(f'Line {i}: depth={depth}, opens={line.count("{")} closes={line.count("}")} | {line.rstrip()[:80]}')

print(f'\nFinal depth: {depth}')
