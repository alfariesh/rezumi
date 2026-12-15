// Files the app leaves in the cache: exports handed to the share sheet (recipients may still be reading them, so they
// are swept later) and the copies Expo's pickers, recorder and image tools make of the person's own files.
import { Directory, Paths } from "expo-file-system";

const exportDirectories = /^(?:resume-export|portfolio-export)-\d+$/;
const exportFiles =
	/^(?:rezumi-\d+\.json|pipeline-flow-\d+\.png|rezumi-sample\.pdf|workspace-.+|practise-speech-\d+\..+|.+\.ics)$/;
// Directory names set by expo-document-picker, -image-picker, -image-manipulator, -print, -audio (iOS, Android) and
// -sharing.
const workingDirectories = /^(?:DocumentPicker|ImagePicker|ImageManipulator|Print|ExpoAudio|Audio|expo-sharing-tmp)$/;
const workingFiles = /^(?:check-parser-.+\.pdf|portfolio-[\w-]+)$/;

/** Finished exports; safe to delete at any time. */
export const exportedFiles = () =>
	Paths.cache.list().filter((entry) => (entry instanceof Directory ? exportDirectories : exportFiles).test(entry.name));

/**
 * Part of signing out: exports, plus files a screen may still be working with (picked documents and pictures,
 * recordings). One file that can't be deleted doesn't keep the others; the first failure is thrown at the end.
 */
export function clearTemporaryFiles() {
	const working = Paths.cache
		.list()
		.filter((entry) => (entry instanceof Directory ? workingDirectories : workingFiles).test(entry.name));
	const errors: unknown[] = [];
	for (const entry of [...exportedFiles(), ...working]) {
		try {
			if (entry.exists) entry.delete();
		} catch (error) {
			errors.push(error);
		}
	}
	if (errors.length > 0) throw errors[0];
}
