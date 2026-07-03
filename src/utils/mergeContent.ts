import DiffMatchPatch from 'diff-match-patch';

export function mergeEditorChanges(localContent: string, remoteContent: string): string {
  const dmp = new DiffMatchPatch();

  const diffs = dmp.diff_main(remoteContent, localContent);
  dmp.diff_cleanupSemantic(diffs);
  const patches = dmp.patch_make(remoteContent, diffs);
  const [mergedText] = dmp.patch_apply(patches, remoteContent);
  return mergedText;
}
