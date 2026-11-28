
import { useRef, useState } from "react";
import {
  IconCloudUpload,
  IconDownload,
  IconPhoto,
  IconX,
} from "@tabler/icons-react";
import { Button, Group, Text, useMantineTheme } from "@mantine/core";
import { Dropzone, MIME_TYPES, type FileWithPath } from "@mantine/dropzone";
import { uploadMedia } from "../../Service/MediaService";


export function DropzoneButton({close, form}:any) {
  const theme = useMantineTheme();
  const openRef = useRef<() => void>(null);
  const [file, setFile]=useState<FileWithPath | null>(null)
  const [fileId, setFileId]=useState<string | null>(null)

  const handleDrop=async(files:FileWithPath[])=>{
    setFile(files[0]);
    uploadMedia(files[0]).then((res)=>{
        console.log("file upload successfully ", res);
        setFileId(res.id);
    }).catch((err)=>{
        console.log("Error uploading file ", err);
    })
  }

  const handleSave=()=>{
    form.setFieldValue('profilePictureId', fileId);
    close();
  }

  return (

    <div className="w-full flex flex-col gap-4">

      <Dropzone
        openRef={openRef}
        onDrop={handleDrop}
        radius="lg"
        multiple={false}
        accept={[MIME_TYPES.png, MIME_TYPES.jpeg]}
        maxSize={5 * 1024 ** 2}
        aria-label="Drop PDF files here"
        className="border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-teal-50 hover:border-teal-500 transition-all p-8"
      >  {
           !file ?
        <div className="pointer-events-none flex flex-col items-center">

          <Group justify="center">
            <Dropzone.Accept>
              <IconDownload
                size={50}
                color={theme.colors.blue[6]}
                stroke={1.5}
              />
            </Dropzone.Accept>

            <Dropzone.Reject>
              <IconX
                size={50}
                color={theme.colors.red[6]}
                stroke={1.5}
              />
            </Dropzone.Reject>

            <Dropzone.Idle>
              <IconCloudUpload
                size={50}
                className="text-teal-600"
                stroke={1.5}
              />
            </Dropzone.Idle>
          </Group>

          <Text ta="center" fw={700} fz="lg" mt="xl">
            <Dropzone.Accept>
              Drop photo here
            </Dropzone.Accept>

            <Dropzone.Reject>
              PDF file must be less than 5mb
            </Dropzone.Reject>

            <Dropzone.Idle>
              Upload Profile Picture
            </Dropzone.Idle>
          </Text>

          <Text
            ta="center"
            size="sm"
            c="dimmed"
            mt="xs"
            className="max-w-sm"
          >
            Drag and drop your photo here, or click below to browse.
            Only <i className="text-black font-semibold">.png & .jpg</i> files up to 5mb are accepted.
          </Text>

        </div>:
       
                <img src={URL.createObjectURL(file)} 
                alt="Preview Profile Image" />
            
        }
      </Dropzone>
    {!file ?  <Button
        size="md"
        radius="md"
        color="teal"
        onClick={() => openRef.current?.()}
        leftSection={<IconCloudUpload size={18} />}
      >
        Select Photo
      </Button> : 
        <div className="flex justify-center gap-2">
            <Button
                size="md"
                radius="md"
                color="red"
                onClick={() => openRef.current?.()}
                leftSection={<IconCloudUpload size={18} />}
            >
                Change Photo
            </Button> 
            <Button  
                size="md"
                radius="md"
                color="teal" 
                onClick={handleSave}
                leftSection={<IconPhoto size={18} />}
                >
                    Save Photo
                </Button>
        </div>}

    </div>
  );
}
